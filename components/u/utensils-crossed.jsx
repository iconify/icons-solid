import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/j/jilvp6b6s.css';
import '../../css/e/enfeokbyi.css';
import '../../css/w/wxv1sos0v.css';
import '../../css/m/m1t74laky.css';
import '../../css/d/dh0vbjb3w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGyRrM8dFL" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="jilvp6b6s"/><path class="enfeokbyi"/></mask></defs><g mask="url(#SVGyRrM8dFL)"><path class="wxv1sos0v"/></g><path class="m1t74laky"/><path class="dh0vbjb3w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:utensils-crossed"} {...others} />);
}

export default Component;
