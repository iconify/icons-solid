import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r3af1abja.css';
import '../../css/q/qcg8t911e.css';
import '../../css/d/du2265b9a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="r3af1abja"/><path class="qcg8t911e"/><path class="du2265b9a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:arrows-up-from-line"} {...others} />);
}

export default Component;
