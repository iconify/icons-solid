import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/odnh28bql.css';
import '../../css/a/a7qqagb0z.css';
import '../../css/y/yi-chbbav.css';
import '../../css/r/r_v3pmbvg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="odnh28bql"/><path class="a7qqagb0z"/><path class="yi-chbbav"/><path class="r_v3pmbvg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:arrow-left-duotone"} {...others} />);
}

export default Component;
