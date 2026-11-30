import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c2aa_qliq.css';
import '../../css/r/rhhb8cc0g.css';
import '../../css/c/cjsg0ab2y.css';
import '../../css/n/n9baun0jc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="c2aa_qliq"/><path class="rhhb8cc0g"/><path class="c2aa_qliq"/><path class="rhhb8cc0g"/><path class="cjsg0ab2y"/><path class="n9baun0jc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:align-vertical-distribute-end-duotone"} {...others} />);
}

export default Component;
