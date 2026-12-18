import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/v6tk72bic.css';
import '../../css/m/m1is5jemp.css';
import '../../css/x/x45ounoqa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="v6tk72bic"/><circle class="m1is5jemp"/><circle class="x45ounoqa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cell-division"} {...others} />);
}

export default Component;
