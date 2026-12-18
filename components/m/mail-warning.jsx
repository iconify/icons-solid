import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/rf7gtyasi.css';
import '../../css/b/b8_4pjvbn.css';
import '../../css/d/duxjtru5f.css';
import '../../css/i/iribqlbjx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="rf7gtyasi"/><path class="b8_4pjvbn"/><path class="duxjtru5f"/><path class="iribqlbjx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:mail-warning"} {...others} />);
}

export default Component;
