import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/l/lg-yzhbpi.css';
import '../../css/x/x-cwlpxbj.css';
import '../../css/a/al3m2mbda.css';
import '../../css/a/ah5n_sbps.css';
import '../../css/r/rcpf2bcby.css';
import '../../css/g/gzoqbhbiq.css';
import '../../css/t/t4c5h7p6h.css';
import '../../css/q/qmyq_mhua.css';
import '../../css/i/iythvj6ky.css';
import '../../css/p/pevmbb-7u.css';
import '../../css/e/ekegk6bnx.css';
import '../../css/g/gzz8j44zl.css';
import '../../css/m/m3qagbc6q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="lg-yzhbpi wm-shadow"/><path class="x-cwlpxbj"/><path class="al3m2mbda"/><path class="ah5n_sbps"/><path class="rcpf2bcby"/><path class="gzoqbhbiq"/><path class="t4c5h7p6h"/><path class="qmyq_mhua"/><path class="iythvj6ky"/><path class="pevmbb-7u wm-a"/><path class="ekegk6bnx wm-a"/><path class="gzz8j44zl wm-shine"/><path class="m3qagbc6q wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:shankh"} {...others} />);
}

export default Component;
