import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/movvj-b5g.css';
import '../../css/o/olu7tlc8u.css';
import '../../css/k/k8yiw1k1t.css';
import '../../css/j/jwr4c-b-c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="movvj-b5g"/><path class="olu7tlc8u"/><path class="k8yiw1k1t"/><path class="jwr4c-b-c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:swatch-book"} {...others} />);
}

export default Component;
