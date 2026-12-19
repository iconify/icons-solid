import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kk74k5b9p.css';
import '../../css/o/ogdgr5gut.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="kk74k5b9p"/><path class="ogdgr5gut"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:courier"} {...others} />);
}

export default Component;
