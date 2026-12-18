import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gtuohcbtv.css';
import '../../css/y/yozhsy5_g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gtuohcbtv"/><circle class="yozhsy5_g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:test-tube"} {...others} />);
}

export default Component;
