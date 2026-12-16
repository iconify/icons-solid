import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/q/qjsnuhfjd.css';
import '../../css/a/ar5lf49ok.css';
import '../../css/q/q7u090hdo.css';
import '../../css/c/cybvmntuv.css';
import '../../css/r/r7y7opbuh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="qjsnuhfjd wm-shadow"/><path class="ar5lf49ok wm-shadow"/><path class="q7u090hdo"/><path class="cybvmntuv"/><path class="r7y7opbuh wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:spray-can"} {...others} />);
}

export default Component;
