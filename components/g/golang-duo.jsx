import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cglt7t9rr.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yxgzkvbfi.css';
import '../../css/e/eveftkbnj.css';
import '../../css/h/hlx9m6bdg.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="cglt7t9rr secondary"/><g class="dt0cm9dhy primary"><path class="yxgzkvbfi"/><path class="eveftkbnj"/><path class="hlx9m6bdg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:golang-duo"} {...others} />);
}

export default Component;
