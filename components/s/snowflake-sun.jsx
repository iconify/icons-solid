import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xdczaab5t.css';
import '../../css/p/pgtge6bms.css';
import '../../css/l/lrjefpc6z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="xdczaab5t"/><path class="pgtge6bms"/><path class="lrjefpc6z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:snowflake-sun"} {...others} />);
}

export default Component;
