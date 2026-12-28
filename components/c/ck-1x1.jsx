import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/v72wjjzip.css';
import '../../css/z/zgoocpfqe.css';
import '../../css/j/jc8mxr8ul.css';
import '../../css/p/p5iiwl7lj.css';
import '../../css/h/hkd5473sr.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="v72wjjzip"/><path class="zgoocpfqe"/><path class="jc8mxr8ul"/><path class="p5iiwl7lj"/><path class="hkd5473sr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:ck-1x1"} {...others} />);
}

export default Component;
