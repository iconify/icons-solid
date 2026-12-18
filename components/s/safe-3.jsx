import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hpy8gbn1u.css';
import '../../css/g/gwb16abyw.css';
import '../../css/v/vpoqw4b9b.css';
import '../../css/i/ie8q67rcu.css';
import '../../css/j/jm3cvyb9p.css';
import '../../css/s/sul8xtbfm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hpy8gbn1u"/><path class="gwb16abyw"/><path class="vpoqw4b9b"/><path class="ie8q67rcu"/><path class="jm3cvyb9p"/><path class="sul8xtbfm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:safe-3"} {...others} />);
}

export default Component;
