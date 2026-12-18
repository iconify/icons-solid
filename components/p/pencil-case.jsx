import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/ai6slhb0l.css';
import '../../css/c/cy1x1h35w.css';
import '../../css/x/x43pnolzr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ai6slhb0l"/><path class="cy1x1h35w"/><path class="x43pnolzr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:pencil-case"} {...others} />);
}

export default Component;
