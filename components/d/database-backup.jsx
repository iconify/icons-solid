import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/u4lxtbc0w.css';
import '../../css/y/yisdr-bxs.css';
import '../../css/x/xye74vbbc.css';
import '../../css/v/vbnkdtbyn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="u4lxtbc0w"/><path class="yisdr-bxs"/><path class="xye74vbbc"/><path class="vbnkdtbyn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:database-backup"} {...others} />);
}

export default Component;
