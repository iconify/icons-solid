import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z_mj4-7og.css';
import '../../css/d/ds_nbdcaf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="z_mj4-7og"/><rect class="ds_nbdcaf"/><line x1="9" x2="15" y1="5.75" y2="5.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:game-cartridge"} {...others} />);
}

export default Component;
