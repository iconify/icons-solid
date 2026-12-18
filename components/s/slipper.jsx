import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nt8yfdcup.css';
import '../../css/t/ta9i2vbpb.css';
import '../../css/e/ej77kibhc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nt8yfdcup"/><path class="ta9i2vbpb"/><path class="ej77kibhc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:slipper"} {...others} />);
}

export default Component;
