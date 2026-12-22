import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/y/ywowgzben.css';
import '../../css/v/v9y7p1-ph.css';
import '../../css/i/i6hh3vbpk.css';
import '../../css/c/c_hsihbbs.css';
import '../../css/a/a5649qb6g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="ywowgzben"/><path class="v9y7p1-ph"/><path class="i6hh3vbpk"/><path class="c_hsihbbs"/><path class="a5649qb6g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:roof"} {...others} />);
}

export default Component;
