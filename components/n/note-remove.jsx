import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z-w4j_b7f.css';
import '../../css/g/gmx7oq6qe.css';
import '../../css/n/nrqt1ebxd.css';
import '../../css/e/eban8ibqc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="z-w4j_b7f"/><path class="gmx7oq6qe"/><path class="nrqt1ebxd"/><path class="eban8ibqc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:note-remove"} {...others} />);
}

export default Component;
