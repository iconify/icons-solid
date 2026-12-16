import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/c/c1784nbdd.css';
import '../../css/o/oj6wuwbve.css';
import '../../css/w/wg05s1fsx.css';
import '../../css/e/eaauecbwj.css';
import '../../css/v/vvx5zcbvx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="c1784nbdd wm-shadow"/><path class="oj6wuwbve wm-shadow"/><path class="wg05s1fsx"/><path class="eaauecbwj"/><path class="vvx5zcbvx wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:message-circle-off"} {...others} />);
}

export default Component;
