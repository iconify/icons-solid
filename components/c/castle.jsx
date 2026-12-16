import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/f/f_kwukb5s.css';
import '../../css/v/v2sru8utz.css';
import '../../css/m/mndzh7ist.css';
import '../../css/q/qs0jgj4tn.css';
import '../../css/d/d162u6bau.css';
import '../../css/k/k1ai5nblp.css';
import '../../css/g/ge6pl5b7t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="f_kwukb5s wm-shadow"/><path class="v2sru8utz"/><path class="mndzh7ist"/><path class="qs0jgj4tn"/><path class="d162u6bau"/><path class="k1ai5nblp wm-shine"/><path class="ge6pl5b7t wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:castle"} {...others} />);
}

export default Component;
