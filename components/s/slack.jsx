import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lq_g3obgj.css';
import '../../css/d/d5it8dbch.css';
import '../../css/j/jnhszkb_w.css';
import '../../css/m/mf4cfybrz.css';
import '../../css/m/m9z3qsbht.css';
import '../../css/h/hoff9tfrf.css';
import '../../css/v/vjbq44z_e.css';
import '../../css/r/rb_7d2iqk.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lq_g3obgj"/><path class="d5it8dbch"/><path class="jnhszkb_w"/><path class="mf4cfybrz"/><path class="m9z3qsbht"/><path class="hoff9tfrf"/><path class="vjbq44z_e"/><path class="rb_7d2iqk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:slack"} {...others} />);
}

export default Component;
