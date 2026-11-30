import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/ju7kytxam.css';
import '../../css/l/lxjqvib7q.css';
import '../../css/p/pyu_5m07w.css';
import '../../css/d/d4l7s105x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ju7kytxam"/><path class="lxjqvib7q"/><path class="pyu_5m07w"/><path class="d4l7s105x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:replace-all"} {...others} />);
}

export default Component;
