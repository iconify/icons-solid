import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gw409zbyf.css';
import '../../css/d/d6ea485wy.css';
import '../../css/u/ulurkcccp.css';
import '../../css/g/g2sk-rb3f.css';
import '../../css/z/zbr15teht.css';
import '../../css/a/ar1iqeenz.css';
import '../../css/a/a-ehivzuy.css';
import '../../css/o/obcs1cbgf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gw409zbyf"/><path class="d6ea485wy"/><path class="ulurkcccp"/><path class="g2sk-rb3f"/><path class="zbr15teht"/><path class="ar1iqeenz"/><path class="a-ehivzuy"/><path class="obcs1cbgf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:microphone-slash-2-broken"} {...others} />);
}

export default Component;
