<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Task;
use Illuminate\Support\Facades\Validator;

class TaskController extends Controller
{
    
    public function store(Request $request){

        $validator = Validator::make($request->all(),[
            'title'=>'required|string|max:255',
            'description'=>'nullable|string',
            'status'=>'required|in:Pending,In Progress,Completed',
            'due_date'=>'nullable|date',
        ]);

        if($validator->fails()){
            return response()->json([
                'status'=>false,
                'errors'=>$validator->errors()
            ],422);
        }

        $task=Task::create([
            'user_id'=>auth()->id(),
            'title'=>$request->title,
            'description'=>$request->description,
            'status'=>$request->status,
            'due_date'=>$request->due_date,
        ]);

        return response()->json([
            'status'=>true,
            'message'=>'Task Created Succesfully',
            'task'=>$task
        ],201);
    }

    public function index(Request $request){
        $tasks = Task::where('user_id',auth()->id())
                    ->latest()
                    ->get();

        return response()->json([
            'status'=>true,
            'tasks'=>$tasks
        ]);
    }


    public function show($id){
        $task = Task::where('id',$id)
                    ->where('user_id',auth()->id())
                    ->first();

        if(!$task){
            return response()->json([
                'status'=>false,
                'message'=>'Task Not Found'
            ],404);
        }

        return response()->json([
            'status'=>true,
            'task'=>$task
        ]);
    }

    // Update Task
    
    public function update(Request $request,$id){
        $task=Task::where('id',$id)
                ->where('user_id',auth()->id())
                ->first();

        if(!$task){
            return response()->json([
                'status'=>false,
                'message'=>'Task not Found'
            ],404);
        }

        $validator = Validator::make($request->all(),[
            'title'=>'required|string|max:255',
            'description'=>'nullable|string',
            'status'=>'required|in:Pending,In Progress,Completed',
            'due_date'=>'nullable|date',
        ]);

        if($validator->fails()){
            return response()->json([
                'status'=>false,
                'errors'=>$validator->errors()
            ],422);
        }

        $task->update([
            'title'=>$request->title,
            'description'=>$request->description,
            'status'=>$request->status,
            'due_date'=>$request->due_date,
        ]);

        return response()->json([
            'status'=>true,
            'message'=>'Task Updated Successfully',
            'task'=>$task
        ]);
    }


    public function destroy($id){
        $task = Task::where('id',$id)
                    ->where('user_id',auth()->id())
                    ->first();

        if(!$task){
            return response()->json([
                'status'=>false,
                'message'=>'Task Not Found'
            ],404);
        }

        $task->delete();

        return response()->json([
            'status'=>true,
            'message'=>'Task Deleted Successfully'
        ]);
    }

}
