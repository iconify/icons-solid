import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p1_62jb5l.css';
import '../../css/x/xzh-adceq.css';
import '../../css/i/ihtetgbui.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="p1_62jb5l"/><path class="xzh-adceq"/><path class="ihtetgbui"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:video"} {...others} />);
}

export default Component;
