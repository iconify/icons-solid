import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bnwk8ub_z.css';
import '../../css/y/yisdr-bxs.css';
import '../../css/o/o5dlfibfx.css';
import '../../css/i/idia3yrow.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="bnwk8ub_z"/><path class="yisdr-bxs"/><path class="o5dlfibfx"/><path class="idia3yrow"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:database-plus"} {...others} />);
}

export default Component;
