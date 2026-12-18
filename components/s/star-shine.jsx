import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p_-x_cbuv.css';
import '../../css/r/rtzh4bc0o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="p_-x_cbuv"/><path class="rtzh4bc0o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:star-shine"} {...others} />);
}

export default Component;
