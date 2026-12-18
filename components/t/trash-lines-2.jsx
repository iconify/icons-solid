import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/i/indz7euvg.css';
import '../../css/i/i3citnbbk.css';
import '../../css/y/yh7x2732m.css';
import '../../css/l/llyia4bme.css';
import '../../css/c/cf6nwrrdg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="indz7euvg"/><path class="i3citnbbk"/><path class="yh7x2732m"/><path class="llyia4bme"/><path class="cf6nwrrdg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:trash-lines-2"} {...others} />);
}

export default Component;
