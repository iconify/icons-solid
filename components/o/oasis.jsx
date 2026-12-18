import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/x97d_pm6a.css';
import '../../css/v/v0y5kot4t.css';
import '../../css/h/hmf-efbym.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="x97d_pm6a"/><path class="v0y5kot4t"/><path class="hmf-efbym"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:oasis"} {...others} />);
}

export default Component;
