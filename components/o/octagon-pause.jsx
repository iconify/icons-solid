import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qmmywjbql.css';
import '../../css/u/u0taidl-u.css';
import '../../css/k/k1_pudqom.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="qmmywjbql"/><path class="u0taidl-u"/><path class="k1_pudqom"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:octagon-pause"} {...others} />);
}

export default Component;
