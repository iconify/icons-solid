import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fnn2ncb7l.css';
import '../../css/i/i05n87bze.css';
import '../../css/x/xd6p6l3xp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fnn2ncb7l"/><path class="i05n87bze"/><path class="xd6p6l3xp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:shield-search-twotone"} {...others} />);
}

export default Component;
