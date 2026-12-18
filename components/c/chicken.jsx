import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/iw4za_bno.css';
import '../../css/e/eejuy2bog.css';
import '../../css/f/fxklxgb1c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="iw4za_bno"/><circle class="eejuy2bog"/><path class="fxklxgb1c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chicken"} {...others} />);
}

export default Component;
