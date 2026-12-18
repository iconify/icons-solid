import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zwt-brbbp.css';
import '../../css/s/sdn9cibxw.css';
import '../../css/p/p01dnu77i.css';
import '../../css/l/lcbx2rfyx.css';
import '../../css/c/cprqg6aah.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="zwt-brbbp"/><rect class="sdn9cibxw"/><path class="p01dnu77i"/><path class="lcbx2rfyx"/><circle class="cprqg6aah"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:prototype"} {...others} />);
}

export default Component;
