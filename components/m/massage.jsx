import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/iuov4ublb.css';
import '../../css/j/jju39-bhg.css';
import '../../css/v/vp3casfyr.css';
import '../../css/n/nsms6nf-d.css';
import '../../css/e/ee27_-hki.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="iuov4ublb"/><circle class="jju39-bhg"/><rect class="vp3casfyr"/><rect class="nsms6nf-d"/><path class="ee27_-hki"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:massage"} {...others} />);
}

export default Component;
