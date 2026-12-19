import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/m/mhlp2u3wx.css';
import '../../css/b/boxcdsbmb.css';
import '../../css/x/x6ciffbos.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="mhlp2u3wx"/><path class="boxcdsbmb"/><path class="x6ciffbos"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:zoom-broken"} {...others} />);
}

export default Component;
