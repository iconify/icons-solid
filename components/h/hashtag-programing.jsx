import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sdiqwlbrr.css';
import '../../css/s/s7jua8bsm.css';
import '../../css/z/zjeu8fc2q.css';
import '../../css/n/n_7d7rbtr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sdiqwlbrr"/><path class="s7jua8bsm"/><path class="zjeu8fc2q"/><path class="n_7d7rbtr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hashtag-programing"} {...others} />);
}

export default Component;
