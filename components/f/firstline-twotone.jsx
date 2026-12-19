import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rirfmy_4g.css';
import '../../css/h/hpmezjiwm.css';
import '../../css/x/xcja4qb9i.css';
import '../../css/q/q9be_p_mu.css';
import '../../css/z/zgu3-sb9z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rirfmy_4g"/><path class="hpmezjiwm"/><path class="xcja4qb9i"/><path class="q9be_p_mu"/><path class="zgu3-sb9z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:firstline-twotone"} {...others} />);
}

export default Component;
