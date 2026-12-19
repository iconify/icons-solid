import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fem6f6jsw.css';
import '../../css/a/a9270yd7c.css';
import '../../css/o/otevhbj2c.css';
import '../../css/b/b99fh_bzg.css';
import '../../css/l/l9xe1loys.css';
import '../../css/p/p7fdmab5m.css';
import '../../css/z/z5gidhjii.css';
import '../../css/r/rsrhfac5n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fem6f6jsw"/><path class="a9270yd7c"/><path class="otevhbj2c"/><path class="b99fh_bzg"/><path class="l9xe1loys"/><path class="p7fdmab5m"/><path class="z5gidhjii"/><path class="rsrhfac5n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:printer-slash-broken"} {...others} />);
}

export default Component;
