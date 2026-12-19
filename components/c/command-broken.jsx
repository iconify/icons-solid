import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xmvx9bbmd.css';
import '../../css/g/gf9jc9x1q.css';
import '../../css/l/liz63bcra.css';
import '../../css/z/z0lsbhbsx.css';
import '../../css/h/h33ktjjse.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xmvx9bbmd"/><path class="gf9jc9x1q"/><path class="liz63bcra"/><path class="z0lsbhbsx"/><path class="h33ktjjse"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:command-broken"} {...others} />);
}

export default Component;
