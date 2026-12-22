import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/c/c2u2kw6uq.css';
import '../../css/g/ghm0iobys.css';
import '../../css/o/ok2qltboz.css';
import '../../css/p/pj4wxwbjh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="c2u2kw6uq"/><path class="ghm0iobys"/><path class="ok2qltboz"/><path class="pj4wxwbjh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:cherry"} {...others} />);
}

export default Component;
