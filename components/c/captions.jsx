import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uv55nz44k.css';
import '../../css/f/f5oea0b4o.css';
import '../../css/e/essp5ebdd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uv55nz44k"/><path class="f5oea0b4o"/><path class="essp5ebdd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:captions"} {...others} />);
}

export default Component;
