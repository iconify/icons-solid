import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/e/epf5ozbxp.css';
import '../../css/c/c6tfa3b9y.css';
import '../../css/o/ojkp1k31a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGxvJ66drd" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="epf5ozbxp"/></mask></defs><g mask="url(#SVGxvJ66drd)"><path class="c6tfa3b9y"/></g><path class="ojkp1k31a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:clouds"} {...others} />);
}

export default Component;
