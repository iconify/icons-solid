import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/ue0l0qb1u.css';
import '../../css/k/k63zyuu6c.css';
import '../../css/e/e41tetbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="ue0l0qb1u"/><path class="k63zyuu6c"/><path class="e41tetbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:circle-gauge"} {...others} />);
}

export default Component;
