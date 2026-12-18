import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e2j2q8bkg.css';
import '../../css/b/bbog-7b5h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="e2j2q8bkg"/><path class="bbog-7b5h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sim-card-alert"} {...others} />);
}

export default Component;
