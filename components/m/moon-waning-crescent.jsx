import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a061-bc8q.css';
import '../../css/b/bz1glo9ul.css';
import '../../css/n/ngmtm7-tc.css';
import '../../css/g/gvadpobhy.css';
import '../../css/m/mluddbcaz.css';
import '../../css/a/aezllxbqx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="a061-bc8q"/><circle class="bz1glo9ul"/><circle class="ngmtm7-tc"/><circle class="gvadpobhy"/><circle class="mluddbcaz"/><circle class="aezllxbqx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:moon-waning-crescent"} {...others} />);
}

export default Component;
