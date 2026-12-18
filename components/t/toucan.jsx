import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t0lf37x1v.css';
import '../../css/t/txnn-xbgj.css';
import '../../css/v/v69n_-brd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="t0lf37x1v"/><path class="txnn-xbgj"/><circle class="v69n_-brd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:toucan"} {...others} />);
}

export default Component;
