import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/be8ykhbxu.css';
import '../../css/x/xz_-ttbsg.css';
import '../../css/e/e41tetbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="be8ykhbxu"/><path class="xz_-ttbsg"/><path class="e41tetbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:circle-gauge"} {...others} />);
}

export default Component;
