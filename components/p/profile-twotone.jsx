import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/di2gobcxa.css';
import '../../css/p/plvhddc2j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="di2gobcxa"/><path class="plvhddc2j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:profile-twotone"} {...others} />);
}

export default Component;
