import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/k9uuk5biv.css';
import '../../css/r/rwja3hbip.css';
import '../../css/b/bp6onpbqj.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="k9uuk5biv"/><path class="rwja3hbip"/><path class="bp6onpbqj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:file-diff"} {...others} />);
}

export default Component;
