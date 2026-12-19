import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b767njbjx.css';
import '../../css/a/aw-a4qbdh.css';
import '../../css/x/xltv5l6oc.css';
import '../../css/f/fn3bu_3lm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b767njbjx"/><path class="aw-a4qbdh"/><path class="xltv5l6oc"/><path class="fn3bu_3lm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:profile-2user-broken"} {...others} />);
}

export default Component;
