import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fx3dnwtqk.css';
import '../../css/s/s-xpyac_b.css';
import '../../css/j/jfa3k6blb.css';
import '../../css/x/xnx-b9-5y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="fx3dnwtqk"/><path class="s-xpyac_b"/><path class="jfa3k6blb"/><path class="xnx-b9-5y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:database-backup"} {...others} />);
}

export default Component;
