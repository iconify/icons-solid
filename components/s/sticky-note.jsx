import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tyefmdbgl.css';
import '../../css/m/mupbi1png.css';
import '../../css/t/tppqcnb5n.css';
import '../../css/g/gmx7oq6qe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tyefmdbgl"/><path class="mupbi1png"/><path class="tppqcnb5n"/><path class="gmx7oq6qe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:sticky-note"} {...others} />);
}

export default Component;
