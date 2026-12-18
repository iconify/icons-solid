import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i95pqb_2q.css';
import '../../css/x/xqrfbfbgh.css';
import '../../css/w/wz172rbgq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="i95pqb_2q"/><circle class="xqrfbfbgh"/><path class="wz172rbgq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:users-hugging"} {...others} />);
}

export default Component;
