import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ivqy5_skf.css';
import '../../css/h/hcw_il60t.css';
import '../../css/z/z2wkspb-h.css';
import '../../css/b/b4u1sjixm.css';
import '../../css/q/qo8-3eb6g.css';
import '../../css/p/ppcc6jvsw.css';
import '../../css/y/yyjns7b3s.css';
import '../../css/q/qrg4ykbix.css';
import '../../css/s/sul8xtbfm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ivqy5_skf"/><path class="hcw_il60t"/><path class="z2wkspb-h"/><path class="b4u1sjixm"/><path class="qo8-3eb6g"/><path class="ppcc6jvsw"/><path class="yyjns7b3s"/><path class="qrg4ykbix"/><path class="sul8xtbfm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:video-vertical"} {...others} />);
}

export default Component;
