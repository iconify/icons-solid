import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bkqflubgu.css';
import '../../css/p/psp21lhhm.css';
import '../../css/z/z068zgbfi.css';
import '../../css/g/ggsqrxb_k.css';
import '../../css/a/aa8_mhfkt.css';
import '../../css/d/da_4t8xeg.css';
import '../../css/s/s7gcsn40d.css';
import '../../css/z/zul9tq6wu.css';
import '../../css/k/ku8fucbxw.css';
import '../../css/r/rzwyp15fw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bkqflubgu"/><path class="psp21lhhm"/><path class="z068zgbfi"/><path class="ggsqrxb_k"/><path class="aa8_mhfkt"/><path class="da_4t8xeg"/><path class="s7gcsn40d"/><path class="zul9tq6wu"/><path class="ku8fucbxw"/><path class="rzwyp15fw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:calendar-edit-broken"} {...others} />);
}

export default Component;
