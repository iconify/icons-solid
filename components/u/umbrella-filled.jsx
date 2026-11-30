import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/egswc9e6q.css';
import '../../css/o/ocd3q5ses.css';
import '../../css/k/k5wwfjjgy.css';
import '../../css/x/xhoh5ub6f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="egswc9e6q"/><path class="ocd3q5ses"/><path class="k5wwfjjgy"/><path class="xhoh5ub6f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:umbrella-filled"} {...others} />);
}

export default Component;
