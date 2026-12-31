import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/b/b9jr7bb7w.css';
import '../../css/o/ozsbdubux.css';
import '../../css/o/ofd7fdbqy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGgMJMCcTb" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="b9jr7bb7w"/></mask></defs><g mask="url(#SVGgMJMCcTb)"><path class="ozsbdubux"/></g><path class="ofd7fdbqy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:message-circle-off"} {...others} />);
}

export default Component;
